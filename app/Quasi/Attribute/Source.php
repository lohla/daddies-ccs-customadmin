<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_Attribute_Source extends Mage_Eav_Model_Entity_Attribute_Source_Abstract
{
    protected $typeFilter;

    public function getAllOptions()
    {
        if (!$this->_options) {
            $this->_options = $this->loadAllOptions();
        }

        return $this->_options;
    }

    public function addFilterByType(string $type)
    {
        $this->typeFilter = $type;

        return $this;
    }

    protected function loadAllOptions()
    {
        $types = Mage::getSingleton('customproduct/quasi_type')->toOptionHash();

        $quasiTools = Mage::getResourceModel('customproduct/quasi_collection')
            ->setOrder('title');

        if ($this->typeFilter) {
            $quasiTools->addFieldToFilter('type', $this->typeFilter);
        }
        $options = [['value' => '', 'label' => '']];

        foreach ($quasiTools as $tool) {
            $type =  $types[$tool->getType()] ?? null;

            $options[] = [
                'value' => $tool->getId(),
                'label' => $tool->getTitle() . ($type && !$this->typeFilter ? " ($type)" : ''),
            ];
        }

        return $options;
    }
}
